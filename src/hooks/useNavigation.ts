import { useState } from 'react';

export interface NavigationItem {
  name: string;
  href: string;
  active?: boolean;
}

export const useNavigation = () => {
  const [activeItem, setActiveItem] = useState('Inicio');

  const navigationItems: NavigationItem[] = [
    { name: 'Inicio', href: '/', active: activeItem === 'Inicio' },
    { name: 'Nosotros', href: '/nosotros', active: activeItem === 'Nosotros' },
    { name: 'Servicios', href: '/servicios', active: activeItem === 'Servicios' },
    { name: 'Clientes', href: '/clientes', active: activeItem === 'Clientes' },
    { name: 'Contacto', href: '/contacto', active: activeItem === 'Contacto' },
  ];

  const setActive = (itemName: string) => {
    setActiveItem(itemName);
  };

  return {
    navigationItems,
    activeItem,
    setActive,
  };
};
