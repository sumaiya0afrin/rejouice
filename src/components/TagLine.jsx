import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import React from "react";
import { GoArrowUpRight } from "react-icons/go";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

export const TagLine = () => {
  const split = SplitText.create(".tagline", {
    type: "lines, words",
  });
  const split2 = SplitText.create(".about p", {
    type: "lines, words",
  });

  gsap.from(split.words, {
    opacity: 1,
    y: 30,
    autoAlpha: 0,
    stagger: 0.02,
    scrollTrigger: {
      trigger: ".tagline",
      start: "top 90%",
    },
  });
  gsap.from(split2.lines, {
    opacity: 1,
    y: 30,
    autoAlpha: 0,
    stagger: 0.02,
    scrollTrigger: {
      trigger: ".about",
      start: "top 80%",
    },
  });
  return (
    <div className="relative z-20 bg-black text-white py-14 px-10">
      <p className="text-[4.2vw] leading-20 font-extralight pb-14 tagline">
        We turn founders’ visions into remarkable brands by combining strategy,
        design, and performance marketing, all under one roof. Explore our
        services.
      </p>

      <div className="border-b border-[#fff] opacity-40"></div>

      <div className="flex justify-between pt-6 about">
        <p className="text-lg">Tomorrow’s brands, today.</p>
        <div className="max-w-[36rem] text-lg flex-1 flex flex-col gap-4">
          <p>
            Since 2013, we have been recognized <br /> globally for helping
            founders build <br /> market-defining brands.
          </p>
          <p>
            We partner with five clients a year to give <br /> each one the
            focus and care they <br /> deserve.
          </p>
          <span className="underline">
            <a href="#" className="flex items-center font-medium gap-1">
              Learn more
              <GoArrowUpRight />
            </a>
          </span>
        </div>
      </div>
    </div>
  );
};
