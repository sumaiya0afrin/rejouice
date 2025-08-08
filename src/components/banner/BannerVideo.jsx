import React, { useRef } from "react";

export const BannerVideo = ({ videoSrc, children }) => {
  const videoSectionRef = useRef(null);
  return (
    <div ref={videoSectionRef} className="fixed z-10 h-full w-full">
      <video
        autoPlay
        loop
        muted
        src={videoSrc}
        className="w-full h-full object-cover cursor-pointer"
      />
      {children}
    </div>
  );
};
