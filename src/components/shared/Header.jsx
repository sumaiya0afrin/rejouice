import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { NavItem } from "./NavItem";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
gsap.registerPlugin(useGSAP);

export const Header = () => {
  useGSAP(() => {
    gsap.from(".nav-item li", {
      opacity: 0,
      y: -10,
      stagger: 0.1,
    });
  });

  const navItems = [
    { label: "home", href: "#" },
    { label: "work", href: "#work" },
    { label: "about", href: "#about" },
    { label: "services", href: "#services" },
    { label: "contact", href: "#contact" },
  ];

  return (
    <header className="h-20 fixed z-30 w-full">
      <nav className="h-full flex items-center justify-between text-white py-4 text-sm mx-12">
        <h4>The Growth Accelerator</h4>
        <ul className="relative flex items-center capitalize gap-1.5 nav-item *:font-bold">
          {navItems.map((item) => (
            <NavItem key={item.label}>{item.label}</NavItem>
          ))}
        </ul>
        <p>
          <a href="#" className="flex items-center font-medium gap-1">
            Let's talk
            <GoArrowUpRight />
          </a>
        </p>
      </nav>
    </header>
  );
};
