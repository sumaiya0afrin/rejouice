import React from "react";
import { useUnderlineAnimation } from "../hooks/useUnderlineAnimation";

export const UnderlineText = ({ children }) => {
  const { underlineRef, handleMouseEnter, handleMouseLeave } =
    useUnderlineAnimation();
  return (
    <div className="relative inline-block cursor-pointer">
      <span
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="text-[3vw] capitalize leading-14"
      >
        {children}
      </span>
      <span
        ref={underlineRef}
        className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
      />
    </div>
  );
};
