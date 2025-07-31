export default function MapaSection() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto overflow-hidden">
        {/* MOBILE/TABLET: Título y barra roja encima del mapa */}
        <div className="flex items-center mb-4 px-4 lg:hidden">
          <div className="w-2 h-8 bg-[#CF1B24] mr-2"></div>
          <h2
            className="text-4xl text-gray-900"
            style={{ fontFamily: "Kanit, sans-serif" }}
          >
            Ubícanos
          </h2>
        </div>
        {/* MAPA RESPONSIVE */}
        <div className="w-full flex justify-center items-center">
          <iframe
            title="Ubicación Mapa"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.719064485204!2d-77.01815982400176!3d-12.117216246951634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c7f6a70c6b1b%3A0x3cde2b0a8b8505a6!2sAv.%20Rep%C3%BAblica%20de%20Panam%C3%A1%204460%2C%20Surquillo%2015047!5e0!3m2!1ses-419!2spe!4v1714595612021!5m2!1ses-419!2pe"
            className="block w-full"
            style={{
              border: 0,
              minHeight: 350,
              minWidth: "100%",
              display: "block",
              // Mobile custom size
              width: "100%",
              height: "500px",
            }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          {/* Mobile override */}
          <style>
            {`
        @media (max-width: 1023px) {
          .max-w-7xl iframe {
            width: 370px !important;
            height: 220px !important;
            min-width: 0 !important;
            min-height: 0 !important;
          }
        }
        `}
          </style>
        </div>
      </div>
    </section>
  );
}
