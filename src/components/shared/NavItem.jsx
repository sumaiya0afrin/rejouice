import React from 'react'
import { useUnderlineAnimation } from '../hooks/useUnderlineAnimation';

export const NavItem = ({ children}) => {
    const { underlineRef, handleMouseEnter, handleMouseLeave } = useUnderlineAnimation();
  return (
    <li className="relative">
    <a 
      href="#"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="block"
    >
      {children}
    </a>
    <span
      ref={underlineRef}
      className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
    />
  </li>
  )
}
