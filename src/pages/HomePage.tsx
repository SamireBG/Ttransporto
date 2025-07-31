import { Link } from "react-router-dom";
import DSC_0474 from "../assets/DSC_0474.png";
import DSC_0711 from "../assets/DSC_0711.png";
import DSC_0857 from "../assets/DSC_0857.png";
import DSC_0747 from "../assets/DSC_0747.png";
import DSC_0582 from "../assets/DSC_0582.png";
import DSC_0511 from "../assets/DSC_0511.png";
import DSC_0550 from "../assets/DSC_0550.png";
import DSC_0773 from "../assets/DSC_0773.png";
import image3 from "../assets/image3.png";
import DSC_0477 from "../assets/DSC_0477.png";
import DSC_0542 from "../assets/DSC_0542.png";
import DSC_0707 from "../assets/DSC_0707.jpg";
import DSC_0560 from "../assets/DSC_0560.png";
import DSC_4334 from "../assets/DSC_4334.png";
import DSC_0798 from "../assets/DSC_0798.png";
import { useState } from "react";

const HomePage = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-[250px] md:h-screen overflow-hidden">
        {/* Imagen de fondo grande (pantallas anchas) */}
        <img
          src={DSC_0474}
          alt="Fondo desktop"
          className="absolute inset-0 w-full h-full object-cover hidden md:block"
        />

        {/* Imagen de fondo para móviles y tablets */}
        <img
          src={DSC_0707}
          alt="Fondo móvil"
          className="absolute inset-0 w-full h-full object-cover block md:hidden"
        />

        {/* Contenido principal + formulario */}
        <div
          className={`
            relative z-10 w-full h-full flex
            px-4 md:px-20
            items-center
            ${showForm ? "justify-between" : "justify-center"}
            md:justify-between
          `}
        >
          {/* Contenido izquierdo */}
          <div
            className={`flex flex-col justify-center text-white transition-all duration-300
              w-full
              items-center text-center
              md:${
                showForm
                  ? "w-1/2 items-start text-left"
                  : "w-full items-center text-center"
              }
              h-full
            `}
          >
            <div>
              {/* h1: cambia el texto según el tamaño de pantalla */}
              <h1
                className="text-2xl sm:text-3xl md:text-xl lg:text-5xl xl:text-6xl mb-6 leading-relaxed"
                style={{
                  fontFamily: "Kanit, sans-serif",
                  display: "inline",
                  backgroundColor: "rgba(255, 255, 255, 0.3)",
                }}
              >
                <span className="block md:hidden">
                  Transporte de carga y logística de última milla
                </span>
                <span className="hidden md:inline">
                  ¿Buscas transporte de carga y logística de última milla?
                </span>
              </h1>
            </div>

            <div className="flex flex-col w-full items-center md:items-start md:mt-10">
              {/* Oculta el párrafo en móviles/tablets */}
              <p
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl mb-8 leading-relaxed hidden md:block"
                style={{
                  fontFamily: "Kanit, sans-serif",
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  padding: "0 8px",
                  width: "fit-content",
                }}
              >
                Transporte de carga
              </p>
              <div className="w-full flex justify-center md:justify-start">
                <button
                  className="px-6 sm:px-10 py-2 text-white text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 shadow-lg self-center md:self-start"
                  style={{
                    backgroundColor: "#CF1B24",
                    fontFamily: "Kanit, sans-serif",
                  }}
                  onClick={() => setShowForm((prev) => !prev)}
                >
                  {showForm ? "Contáctanos" : "Contáctanos"}
                </button>
              </div>
            </div>
          </div>

          {/* Formulario derecho SOLO en desktop/tablet */}
          <div
            className={`transition-all duration-500 ease-in-out hidden md:block ${
              showForm ? "w-1/2" : "w-0 overflow-hidden"
            }`}
          >
            <div
              className="p-4 sm:p-6 lg:p-8 shadow-xl mt-8 lg:mt-0"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.7)" }}
            >
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl text-gray-800 mb-6 text-center underline"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Mándanos un mensaje
              </h2>

              <form className="space-y-4">
                <div>
                  <label
                    className="block text-gray-700 mb-2 text-lg sm:text-xl"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Nombres y Apellidos:
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="Ingresa tu nombre completo"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      backgroundColor: "rgba(115, 106, 106, 0.5)",
                      borderRadius: "15px 15px 0 15px",
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-gray-700 mb-2 text-lg sm:text-xl"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Teléfono:
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
                      placeholder="Tu teléfono"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        backgroundColor: "rgba(115, 106, 106, 0.5)",
                        borderRadius: "15px 15px 0 15px",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-gray-700 mb-2 text-lg sm:text-xl"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Ciudad:
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
                      placeholder="Tu ciudad"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        backgroundColor: "rgba(115, 106, 106, 0.5)",
                        borderRadius: "15px 15px 0 15px",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-gray-700 mb-2 text-lg sm:text-xl"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Email:
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="tu@email.com"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      backgroundColor: "rgba(115, 106, 106, 0.5)",
                      borderRadius: "15px 15px 0 15px",
                    }}
                  />
                </div>

                <div>
                  <label
                    className="block text-gray-700 mb-2 text-lg sm:text-xl"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Mensaje:
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none resize-none"
                    placeholder="Cuéntanos sobre tu necesidad de transporte..."
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      backgroundColor: "rgba(115, 106, 106, 0.5)",
                      borderRadius: "15px 15px 0 15px",
                    }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="px-12 sm:px-16 lg:px-20 py-2 text-white text-lg sm:text-xl rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg mx-auto block"
                  style={{
                    backgroundColor: "#8E191F",
                    fontFamily: "Kanit, sans-serif",
                  }}
                >
                  ENVIAR
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario para móviles: SOLO visible en móviles y solo si showForm */}
      {showForm && (
        <div className="block md:hidden w-full px-2 mt-4">
          <div
            className="p-4 sm:p-6 rounded-lg"
            style={{
              backgroundColor: "#F3EAEA", // color de fondo similar al de la imagen
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              maxWidth: 450,
              margin: "0 auto",
            }}
          >
            <h2
              className="text-2xl font-bold text-gray-900 mb-6 text-center underline"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              Mándanos un mensaje
            </h2>
            <form className="space-y-4">
              <div>
                <label
                  className="block text-gray-800 mb-2 text-base font-semibold"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nombres y Apellidos:
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border-none outline-none"
                  placeholder="Ingresa tu nombre completo"
                  style={{
                    fontFamily: "Kanit, sans-serif",
                    backgroundColor: "#E2D3D3",
                    borderRadius: "12px",
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-gray-800 mb-2 text-base font-semibold"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Teléfono:
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border-none outline-none"
                    placeholder="Tu teléfono"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      backgroundColor: "#E2D3D3",
                      borderRadius: "12px",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-800 mb-2 text-base font-semibold"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Ciudad:
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border-none outline-none"
                    placeholder="Tu ciudad"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      backgroundColor: "#E2D3D3",
                      borderRadius: "12px",
                    }}
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-gray-800 mb-2 text-base font-semibold"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Email:
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border-none outline-none"
                  placeholder="tu@email.com"
                  style={{
                    fontFamily: "Kanit, sans-serif",
                    backgroundColor: "#E2D3D3",
                    borderRadius: "12px",
                  }}
                />
              </div>
              <div>
                <label
                  className="block text-gray-800 mb-2 text-base font-semibold"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Mensaje:
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border-none outline-none resize-none"
                  placeholder="Cuéntanos sobre tu necesidad de transporte..."
                  style={{
                    fontFamily: "Kanit, sans-serif",
                    backgroundColor: "#E2D3D3",
                    borderRadius: "12px",
                  }}
                ></textarea>
              </div>
              <button
                type="submit"
                className="px-10 py-2 text-white text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg mx-auto block font-bold"
                style={{
                  backgroundColor: "#8E191F",
                  fontFamily: "Kanit, sans-serif",
                }}
              >
                ENVIAR
              </button>
            </form>
          </div>
        </div>
      )}

      {/* About Us Section */}
      <section className="bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* MOBILE */}
          <div className="block lg:hidden py-6">
            {/* Título */}
            <div className="flex items-start gap-2 mb-6">
              <div className="w-2 h-14 bg-red-600"></div>
              <h2 className="text-xl font-bold text-gray-800 leading-tight font-[Kanit]">
                Nos especializamos en transporte de carga urbana y logística de
                última milla
              </h2>
            </div>

            {/* Texto + Imagen */}
            <div className="flex items-start">
              <div className="flex-1 flex flex-col">
                <p className="text-gray-600 text-sm leading-relaxed text-justify font-[Kanit] mb-4">
                  Somos una empresa especializada en el transporte de carga,
                  operación logística urbana y delivery de última milla con más
                  de siete años en el mercado y que forma parte del grupo
                  empresarial TEMPANO. Contamos con flota propia de 6m3, 10m3,
                  12m3 y 19m3, las cuales cuentan con un sistema de rastreo
                  satelital (GPS) en tiempo real y cuya función principal es la
                  de proporcionar a nuestros clientes la ubicación exacta y
                  tiempo esperado de entrega de mercadería a través de la
                  interconexión con una plataforma web diseñada exclusivamente
                  para el tracking de la ruta.
                </p>

                {/* Botón centrado */}
                <div className="flex justify-center">
                  <Link to="/contacto" className="px-6 py-2 bg-red-600 text-white text-base font-[Kanit] hover:bg-red-700 transition">
                    Contáctanos
                  </Link>
                </div>
              </div>

              <img
                src={DSC_0560}
                alt="Centro de distribución logística"
                className="w-40 h-80 object-cover"
                style={{
                  alignSelf: "flex-start",
                  position: "relative",
                  right: "-20px",
                }}
              />
            </div>
          </div>
          {/* DESKTOP layout */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-4 items-start">
            {/* Left Container - Solo visible en desktop */}
            <div className="hidden lg:flex lg:col-span-3 justify-center lg:justify-center">
              <div
                className="overflow-hidden"
                style={{ width: "70%", height: "70%" }}
              >
                <img
                  src={DSC_0711}
                  alt="Almacén de carga"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Container */}
            <div className="py-2 lg:py-15 lg:col-span-9 sm:space-y-8 ">
              {/* Title Container */}
              <div>
                <div className="flex items-start gap-2 mb-6">
                  <div
                    className="sm:w-2 sm:h-32 flex-shrink-0"
                    style={{ backgroundColor: "#E81C21" }}
                  ></div>
                  <h2
                    className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Nos especializamos en transporte de carga urbana y logística
                    de última milla
                  </h2>
                </div>
              </div>

              {/* Lower Container */}
              <div className="grid lg:grid-cols-12 gap-6 items-start sm:py-8">
                {/* Left Container - Oculto en móviles */}
                <div className="hidden lg:flex lg:col-span-3 justify-center lg:justify-center">
                  <div
                    className="overflow-hidden"
                    style={{ width: "100%", height: "130%" }}
                  >
                    <img
                      src={DSC_0857}
                      alt="Centro de distribución logística"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Container */}
                <div className="lg:col-span-9 sm:p-6 flex flex-col justify-between sm:pr-40">
                  <p
                    className=" text-gray-600 leading-relaxed text- sm:text-2xl text-justify"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Somos una empresa especializada en el transporte de carga,
                    operación logística urbana y delivery de última milla con
                    más de siete años en el mercado y que forma parte del grupo
                    empresarial TEMPANO. Contamos con flota propia de 6m3, 10m3,
                    12m3 y 19m3, las cuales cuentan con un sistema de rastreo
                    satelital (GPS) en tiempo real y cuya función principal es
                    la de proporcionar a nuestros clientes la ubicación exacta y
                    tiempo esperado de entrega de mercadería a través de la
                    interconexión con una plataforma web diseñada exclusivamente
                    para el tracking de la ruta. 
                  </p>

                  <div className="text-center sm:mt-6">
                    <Link
                      to="/contacto"
                      className="sm:px-10 sm:py-4 text-white text-3xl transition-all duration-300 transform hover:scale-105"
                      style={{
                        backgroundColor: "#E81C21",
                        fontFamily: "Kanit, sans-serif",
                      }}
                    >
                      Contáctanos
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-2 lg:py-16 sm:py-24 lg:py-32 bg-white relative overflow-hidden">
        {/* MOBILE layout */}
        <div className="block lg:hidden bg-[#D61F26] py-10 px-4">
          {/* Título arriba */}
          <h2
            className="text-4xl text-white mb-6 text-center"
            style={{ fontFamily: "Kanit, sans-serif" }}
          >
            Nuestra Filosofía
          </h2>
          {/* Imagen a la izquierda y párrafo a la derecha */}
          <div className="flex flex-row items-start">
            <img
              src={DSC_4334}
              alt="Decorativo filosofía"
              className="w-35 h-40 flex-shrink-0"
              style={{
                objectPosition: "center",
                alignSelf: "flex-start",
                position: "relative",
                left: "-20px",
                bottom: "-60px",
              }}
            />
            <p
              className="text-white text-base leading-relaxed text-left font-[Kanit]"
              style={{
                wordSpacing: "0.15em",
                letterSpacing: "0.01em",
              }}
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
          {/* Contenedor Padre */}
          <div className="relative w-full flex items-center justify-center px-4 sm:px-0 min-h-[400px] lg:h-[500px]">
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

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Container */}
                <div className="relative z-20 pt-6 sm:py-8 lg:py-10 lg:col-span-4">
                  <h2
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black lg:text-gray-800 mb-6 block"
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
                    moderno sistema de distribución y logística urbana formal y
                    segura acorde a las exigencias del mercado. Nuestro objetivo
                    es convertirnos en los mejores socios estratégicos de su
                    empresa.
                  </p>
                  <button
                    className="px-6 sm:px-8 py-3 text-white font-semibold text-lg sm:text-xl transition-all duration-300 transform hover:scale-105"
                    style={{
                      backgroundColor: "#4B3D3D",
                      fontFamily: "Kanit, sans-serif",
                    }}
                  >
                    DESCUBRE MÁS
                  </button>
                </div>

                {/* Right Container */}
                <div className="flex justify-center lg:justify-end relative z-20 pb-4 sm:py-8 lg:py-10 lg:col-span-8">
                  <div className="rounded-3xl overflow-hidden shadow-xl w-full max-w-md lg:max-w-none">
                    <img
                      src={DSC_0747}
                      alt="Equipo de trabajo en almacén"
                      className="w-full h-64 sm:h-80 lg:h-96 xl:h-[500px] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestras Unidades Section */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="flex items-start gap-4 mb-6 justify-center">
              <div
                className="w-2 h-10 lg:h-14 flex-shrink-0"
                style={{ backgroundColor: "#E81C21" }}
              ></div>
              <h2
                className="text-4xl sm:text-3xl md:text-4xl lg:text-6xl text-gray-800"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Nuestras Unidades
              </h2>
            </div>
          </div>

          {/* MOBILE layout */}
          <div className="block md:hidden space-y-6">
            {/* Item 1 */}
            <div className="flex items-center bg-[#E9E2E2] overflow-visible">
              <img
                src={DSC_0582}
                alt="Camioneta tipo van Panel 1TL"
                className="w-32 h-24 object-cover flex-shrink-0 -my-4 ml-2"
              />
              <div className="flex-1 px-4 py-4">
                <span className="block text-gray-900 text-base font-semibold font-[Kanit]">
                  Camioneta tipo van Panel 1TL
                </span>
              </div>
            </div>
            {/* Item 2 */}
            <div className="flex items-center bg-[#E9E2E2] overflow-visible">
              <div className="flex-1 px-4 py-4">
                <span className="block text-gray-900 text-base font-semibold font-[Kanit]">
                  Camión con furgón cerrado
                  <br />
                  con sistema de refrigeración
                </span>
              </div>
              <img
                src={DSC_0550}
                alt="Camión con furgón cerrado con sistema de refrigeración"
                className="w-32 h-24 object-cover flex-shrink-0 -my-4 mr-2"
              />
            </div>
            {/* Item 3 */}
            <div className="flex items-center bg-[#E9E2E2] overflow-visible">
              <img
                src={DSC_0773}
                alt="Camión con furgón cerrado de 3 TL"
                className="w-32 h-24 object-cover flex-shrink-0 -my-4 ml-2 transform md:scale-x-100 scale-x-[-1]"
              />
              <div className="flex-1 px-4 py-4">
                <span className="block text-gray-900 text-base font-semibold font-[Kanit]">
                  Camión con furgón cerrado
                  <br />
                  de 3 TL
                </span>
              </div>
            </div>
            {/* Item 4 */}
            <div className="flex items-center bg-[#E9E2E2] overflow-visible">
              <div className="flex-1 px-4 py-4">
                <span className="block text-gray-900 text-base font-semibold font-[Kanit]">
                  Camión con furgón cerrado
                  <br />
                  de 1.5 TL
                </span>
              </div>
              <img
                src={DSC_0511}
                alt="Camión con furgón cerrado de 1.5 TL"
                className="w-32 h-24 object-cover flex-shrink-0 -my-4 mr-2 transform md:scale-x-100 scale-x-[-1]"
              />
            </div>
          </div>

          {/* DESKTOP layout */}
          <div className="hidden md:block">
            {/* Vehicle Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {/* Camioneta tipo van Panel 1TL */}
              <div className="relative group overflow-hidden rounded-lg shadow-lg">
                <img
                  src={DSC_0582}
                  alt="Camioneta tipo van Panel 1TL"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ backgroundColor: "rgba(156, 13, 20, 0.5)" }}
                >
                  <h3
                    className="text-white text-lg font-semibold"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Camioneta tipo van Panel 1TL
                  </h3>
                </div>
              </div>

              {/* Camión con furgón cerrado con sistema de refrigeración */}
              <div className="relative group overflow-hidden rounded-lg shadow-lg">
                <img
                  src={DSC_0511}
                  alt="Camión con furgón cerrado con sistema de refrigeración"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ backgroundColor: "rgba(156, 13, 20, 0.5)" }}
                >
                  <h3
                    className="text-white text-lg font-semibold"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Camión con furgón cerrado con sistema de refrigeración
                  </h3>
                </div>
              </div>

              {/* Camión con furgón cerrado de 3 TL */}
              <div className="relative group overflow-hidden rounded-lg shadow-lg">
                <img
                  src={DSC_0550}
                  alt="Camión con furgón cerrado de 3 TL"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ backgroundColor: "rgba(156, 13, 20, 0.5)" }}
                >
                  <h3
                    className="text-white text-lg font-semibold"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Camión con furgón cerrado de 3 TL
                  </h3>
                </div>
              </div>

              {/* Camión con furgón cerrado de 15 TL */}
              <div className="relative group overflow-hidden rounded-lg shadow-lg">
                <img
                  src={DSC_0773}
                  alt="Camión con furgón cerrado de 15 TL"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ backgroundColor: "rgba(156, 13, 20, 0.5)" }}
                >
                  <h3
                    className="text-white text-lg font-semibold"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Camión con furgón cerrado de 15 TL
                  </h3>
                </div>
              </div>
            </div>

            {/* Ver Más Button */}
            <div className="text-center">
              <Link
                to="/servicios"
                className="px-10 py-3 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                style={{
                  backgroundColor: "#CF1B24",
                  fontFamily: "Kanit, sans-serif",
                }}
              >
                VER MÁS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Clientes Section */}
      <section className="pb-10 lg:py-10 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* MOBILE layout */}
          <div className="block lg:hidden bg-white p-4 mx-auto max-w-md">
            {/* Título con barra roja */}
            <div className="flex items-center mb-2 justify-center">
              <div className="w-1 h-7 bg-[#E81C21] mr-2 rounded"></div>
              <h2
                className="text-3xl text-gray-800 text-center"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Nuestros Clientes
              </h2>
            </div>
            {/* Logos */}
            <div className="flex flex-wrap justify-center items-center gap-2 my-4 -mx-12">
              <img
                src={DSC_0798}
                alt="Logos de nuestros clientes"
                className="w-full object-contain"
              />
            </div>
            {/* Texto */}
            <p
              className="text-gray-700 text-sm leading-relaxed text-justify mb-4"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              Contamos con amplia experiencia en el sector, respaldada por la
              confianza de reconocidas empresas que han depositado en nosotros
              sus operaciones. Esta trayectoria nos permite ofrecer un servicio
              eficiente, puntual y adaptado a las exigencias del rubro.
            </p>
            {/* Botón tipo link */}
            <div className="flex items-center gap-2 mt-2">
              <span
                className="text-base font-bold text-gray-900"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                CONTACTANOS
              </span>
              <div className="flex-1 h-1 bg-[#E81C21] rounded ml-2"></div>
            </div>
          </div>
          {/* DESKTOP layout */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Container - Desktop */}
            <div className="lg:col-span-6 relative hidden lg:block">
              <div className="relative z-10 p-8 flex items-center justify-center">
                <img
                  src={image3}
                  alt="Logos de nuestros clientes"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Right Container */}
            <div className="lg:col-span-6 p-4 w-full">
              {/* Título con imagen al lado en MOBILE */}
              <div className="flex items-center gap-4 mb-6 m-4 lg:hidden">
                <img
                  src={image3}
                  alt="Logos de nuestros clientes"
                  className="w-12 h-12 object-contain flex-shrink-0"
                />
                <div
                  className="w-2 h-10 flex-shrink-0"
                  style={{ backgroundColor: "#E81C21" }}
                ></div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-gray-800"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nuestros Clientes
                </h2>
              </div>
              {/* Título SOLO en Desktop */}
              <div className="flex items-start gap-4 mb-6 m-4 hidden lg:flex">
                <div
                  className="w-2 lg:h-16 flex-shrink-0"
                  style={{ backgroundColor: "#E81C21" }}
                ></div>
                <h2
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nuestros Clientes
                </h2>
              </div>

              <p
                className="text-gray-600 text-base sm:text-lg leading-relaxed m-4 text-justify"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Contamos con amplia experiencia en el sector, respaldada por la
                confianza de reconocidas empresas que han depositado en nosotros
                sus operaciones. Esta trayectoria nos permite ofrecer un
                servicio eficiente, puntual y adaptado a las exigencias del
                rubro.
              </p>
              <p
                className="text-gray-800 text-base sm:text-lg italic m-4 font-medium text-center"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                ¡Calidad, puntualidad y especialización que marcan la
                diferencia!
              </p>
              <div className="text-center">
                <Link
                  to="/contacto"
                  className="px-8 py-3 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                  style={{
                    backgroundColor: "#CF1B24",
                    fontFamily: "Kanit, sans-serif",
                  }}
                >
                  Contáctanos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calidad en el Servicio y el Personal Section */}
      <section
        className="pb-20 w-[auto]"
      >
        {/* MOBILE/TABLET layout: SOLO visible en mobile y tablet */}
        <div className="lg:hidden">
          {/* Imagen superior */}
          <img
            src={DSC_0542}
            alt="Flota de vehículos de transporte"
            className="w-screen object-cover mb-6"
          />

          {/* Servicios */}
          <div className="mb-10 px-4">
            <h3
              className="text-3xl sm:text-2xl text-white px-10 py-2 mb-4 -ml-4"
              style={{
                backgroundColor: "#C72222",
                fontFamily: "Kanit, sans-serif",
                width: "fit-content",
              }}
            >
              Nuestros Servicios
            </h3>
            <p
              className="text-base sm:text-lg text-gray-800 leading-relaxed mb-2 pr-10"
              style={{
                fontFamily: "Kanit, sans-serif",
                textAlign: "justify",
              }}
            >
              El servicio de transporte de carga que ofrecemos en Ttransporte
              está enfocado en satisfacer cada una de sus necesidades.
            </p>
          </div>

          {/* Personal */}
          <div className="mb-4 text-right px-4">
            <h3
              className="text-3xl sm:text-2xl text-white px-10 py-2 mb-4 inline-block -mr-4"
              style={{
                backgroundColor: "#635555",
                fontFamily: "Kanit, sans-serif",
                width: "fit-content",
              }}
            >
              Nuestro Personal
            </h3>
            <p
              className="text-base sm:text-lg text-gray-800 leading-relaxed pl-10"
              style={{
                fontFamily: "Kanit, sans-serif",
                textAlign: "justify",
              }}
            >
              Contamos con un equipo con experiencia, formación del MTC, seguro
              SCTR y todos los beneficios laborales. Además, están debidamente
              uniformados y equipados para cada servicio.
            </p>
          </div>
        </div>

        {/* DESKTOP layout: SOLO visible en desktop */}
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Contenedor superior */}
            <div className="text-center mb-16">
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Calidad en el Servicio y el Personal
              </h2>
            </div>

            {/* Contenedor inferior */}
            <div className="space-y-12">
              {/* Contenedor superior */}
              <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
                {/* Imagen izquierda */}
                <div className="lg:col-span-6 order-2 lg:order-1 lg:-ml-8 xl:-ml-16">
                  <img
                    src={DSC_0477}
                    alt="Flota de vehículos de transporte"
                    className="w-full h-full object-contain pr-0 sm:pr-0 lg:pr-6 xl:pr-6"
                  />
                </div>

                {/* Services Card derecha */}
                <div className="lg:col-span-5 order-1 lg:order-2">
                  <div
                    className="p-6 sm:p-8 text-white h-full flex flex-col justify-center"
                    style={{
                      backgroundColor: "#C72222",
                      borderTopRightRadius: "60px",
                    }}
                  >
                    <h3
                      className="text-3xl sm:text-4xl lg:text-5xl mb-4 border-b-4 border-white pb-2"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Nuestros Servicios
                    </h3>
                    <p
                      className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-justify"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      El servicio de transporte de carga que ofrecemos en
                      Ttransporte está enfocado en satisfacer cada una de sus
                      necesidades.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contenedor inferior */}
              <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
                {/* Personal Card izquierda */}
                <div className="lg:col-span-5 order-1 lg:order-1">
                  <div
                    className="p-6 sm:p-8 text-white h-full flex flex-col justify-center"
                    style={{
                      backgroundColor: "#635555",
                      borderBottomLeftRadius: "60px",
                    }}
                  >
                    <h3
                      className="text-3xl sm:text-4xl lg:text-5xl mb-4 border-b-4 border-white pb-2"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Nuestro Personal
                    </h3>
                    <p
                      className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-justify"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Contamos con un equipo con experiencia, formación del MTC,
                      seguro SCTR y todos los beneficios laborales. Además,
                      están debidamente uniformados y equipados para cada
                      servicio.
                    </p>
                  </div>
                </div>

                {/* Imagen derecha */}
                <div className="lg:col-span-6 order-2 lg:order-2 lg:-mr-8 xl:-mr-16">
                  <img
                    src={DSC_0542}
                    alt="Personal de transporte trabajando"
                    className="w-full h-full object-contain pl-0 sm:pl-0 lg:pl-6 xl:pl-6"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call-to-Action Section */}
      <section className="hidden md:block py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                to="/servicios"
                className="px-8 sm:px-10 lg:px-12 py-3 sm:py-4 text-white font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
                style={{
                  backgroundColor: "#CF1B24",
                  fontFamily: "Kanit, sans-serif",
                }}
              >
                DESCUBRE MÁS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
