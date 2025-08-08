import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
gsap.registerPlugin(useGSAP);

export const useUnderlineAnimation = () => {
  const underlineRef = useRef(null);

  useGSAP(() => {
    gsap.set(underlineRef.current, {
      scaleX: 0,
      transformOrigin: "left center",
    });
  });

  const handleMouseEnter = () => {
    gsap.to(underlineRef.current, {
      scaleX: 1,
      duration: 0.5,
      ease: "power2.out",
      transformOrigin: "left center",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(underlineRef.current, {
      scaleX: 0,
      duration: 0.5,
      ease: "power2.out",
      transformOrigin: "right center",
    });
  };
  return { underlineRef, handleMouseEnter, handleMouseLeave };
};
