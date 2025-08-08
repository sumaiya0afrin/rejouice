import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

export const HoverImageVideo = ({ imageSrc, videoSrc, logoSrc, caption }) => {
  const videoRef = useRef(null);
  const imageSectionRef = useRef(null);
  const imageRef = useRef(null);
  const logoRef = useRef(null);

  useGSAP(() => {
    // Initial setup - hide video
    gsap.set(videoRef.current, {
      opacity: 0,
      scale: 0.8,
      xPercent: -50, // Center horizontally
      yPercent: -50, // Center vertically
    });

    // Mouse move handler
    const handleMouseMove = (e) => {
      if (!imageSectionRef.current) return;

      // Get position relative to the image section
      const rect = imageSectionRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      gsap.to(videoRef.current, {
        x: x,
        y: y,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    // Mouse enter handler
    const handleMouseEnter = () => {
      gsap.to(logoRef.current, { opacity: 0 });
      gsap.to(imageRef.current, { opacity: 0.5 });
      gsap.to(videoRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
      });

      window.addEventListener("mousemove", handleMouseMove);
    };

    // Mouse leave handler
    const handleMouseLeave = () => {
      gsap.to(logoRef.current, { opacity: 1 });
      gsap.to(imageRef.current, { opacity: 1 });
      gsap.to(videoRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.3,
      });

      window.removeEventListener("mousemove", handleMouseMove);
    };

    // Add event listeners
    const section = imageSectionRef.current;
    if (section) {
      section.addEventListener("mouseenter", handleMouseEnter);
      section.addEventListener("mouseleave", handleMouseLeave);
    }

    // Cleanup
    return () => {
      if (section) {
        section.removeEventListener("mouseenter", handleMouseEnter);
        section.removeEventListener("mouseleave", handleMouseLeave);
      }
      window.removeEventListener("mousemove", handleMouseMove);
    };
  });

  return (
    <div
      ref={imageSectionRef}
      className="w-full h-full relative cursor-pointer overflow-hidden"
    >
      <div
        ref={videoRef}
        className="absolute z-30 pointer-events-none w-[250px] h-[300px]"
      >
        <p className="text-center font-bold text-white drop-shadow-md mb-1">
          Case study {caption}
        </p>
        <video
          autoPlay
          loop
          muted
          playsInline
          src={videoSrc}
          className="w-full h-full object-cover"
        />
      </div>

      <img
        ref={imageRef}
        src={imageSrc}
        alt={caption}
        className="h-full w-full object-cover transition-opacity duration-300"
      />

      {logoSrc && (
        <div
          ref={logoRef}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-36 transition-opacity duration-300"
        >
          <img
            src={logoSrc}
            alt={`${caption} logo`}
            className="w-full h-full"
          />
        </div>
      )}
    </div>
  );
};
