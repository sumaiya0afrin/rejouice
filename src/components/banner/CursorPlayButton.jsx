import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useRef } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BannerVideo } from "./BannerVideo";
import { UnderlineText } from "./UnderlineText";
gsap.registerPlugin(useGSAP);

export const CursorPlayButton = () => {
  const playRef = useRef(null);
  const videoSectionRef = useRef(null);

  useGSAP(() => {
    gsap.set(playRef.current, { opacity: 0 });

    window.addEventListener("mousemove", (dets) => {
      gsap.to(playRef.current, {
        x: dets.x,
        y: dets.y,
      });
    });

    videoSectionRef.current.addEventListener("mouseenter", () => {
      gsap.to(playRef.current, {
        opacity: 1,
      });
    });
    videoSectionRef.current.addEventListener("mouseleave", () => {
      gsap.to(playRef.current, {
        opacity: 0,
      });
    });
  });
  return (
    <>
      <p
        ref={playRef}
        className="fixed z-20 flex items-center gap-2 text-gray-200 capitalize pointer-events-none"
        style={{
          left: "3%",
          top: 0,
          transform: "translate(-50%, -50%)",
          opacity: 0,
        }}
      >
        <FontAwesomeIcon icon={faPlay} /> play reel
      </p>

      <div ref={videoSectionRef} className="fixed z-10 h-full w-full">
        <BannerVideo videoSrc="/src/assets/bannerVideo.mp4">
          <div className="fixed inset-0 flex items-center justify-center">
            <UnderlineText>showreel</UnderlineText>
          </div>
        </BannerVideo>
      </div>
    </>
  );
};
