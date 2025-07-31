import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FiPhone, FiMapPin, FiMail, FiClock } from "react-icons/fi";
import { BsCardText, BsWallet2 } from "react-icons/bs";
import "../index.css";

const contactItems = [
  {
    id: 1,
  icon: <FiPhone size={36} />,
  title: "Teléfono",
  info: "(01) 716-3100 Anexo 136 \n +51 998 343 160"
  },
  {
    id: 2,
    icon: <FiMapPin size={36} />,
    title: "Dirección",
    info: "Av. República de Panamá N° 4460 \n Surquillo - Lima",
  },
  { id: 3, icon: <BsCardText size={36} />, title: "RUC", info: "20551229620" },
  {
    id: 4,
    icon: <FiMail size={36} />,
    title: "Correo",
    info: "dmorey@tempano.net \n transporte@tempano.net",
  },
  { id: 5, icon: <FiClock size={36} />, title: "Horario", info: "Las 24 horas - Previa Coordinación" },
  {
    id: 6,
    icon: <BsWallet2 size={36} />,
    title: "Pago",
    info: "Transferencia Bancaria / Efectivo",
  },
];

export default function ContactCarousel() {
  const [selected, setSelected] = useState<number | null>(null);
  const [swiper, setSwiper] = useState<any>(null);

  const handleSelect = (id: number) => {
    if (selected === id) {
      setSelected(null);
      swiper?.autoplay?.start();
    } else {
      setSelected(id);
      swiper?.autoplay?.stop();
    }
  };

  return (
    <div className="w-sm mx-auto">
      {/* Carrusel */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={16}
        slidesPerView="auto"
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        onSwiper={(s) => setSwiper(s)}
        className="overflow-hidden w-full"
      >
        {contactItems.map((item) => (
          <SwiperSlide
            key={item.id}
            className="!w-auto flex justify-center px-5 py-4"
          >
            <div
              onClick={() => handleSelect(item.id)}
              className={`w-18 h-18 rounded-full flex items-center justify-center cursor-pointer shadow-md transition-all duration-300 ${
                selected === item.id
                  ? "scale-140 bg-[#E81C21] text-white"
                  : "bg-[#9B8C8C] text-white"
              }`}
            >
              {item.icon}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Info debajo del carrusel */}
      {selected && (
        <div className="relative m-4 bg-[#E5DEDE] rounded-xl shadow-md p-4 text-center"> {/* agregar text-white si es bg-[#E81C21] o text-xl si se quiere agrandar el texto */}
          {/* Flecha apuntando arriba */}
          <div className="absolute top-[-10px] transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-gray-100"></div>

          <h4 className="text-lg font-bold">
            {contactItems.find((i) => i.id === selected)?.title}
          </h4>
          <p className="whitespace-pre-line">{contactItems.find((i) => i.id === selected)?.info}</p>
        </div>
      )}
    </div>
  );
}
