import rivianImg from "../../assets/images/rivian.avif";
import ouraImg from "../../assets/images/oura.png";
import moxionImg from "../../assets/images/moxionpower.png";

import work1 from "../../assets/works/Work-01.mp4";
import work2 from "../../assets/works/Work-02.mp4";
import work3 from "../../assets/works/Work-03.mp4";
import { HoverImageVideo } from "../shared/HoverImageVideo";

export const Works = () => {
  return (
    <section className="bg-black relative z-20 text-white py-14 px-10">
      <div className="flex justify-between text-xl">
        <h3>Highlights</h3>
        <p>
          <a href="#">See the work</a>
        </p>
      </div>

      {/* Top Rivian Image */}
      <div className="w-full mb-6">
        <HoverImageVideo
          imageSrc={rivianImg}
          videoSrc={work1}
          logoSrc="/src/assets/images/rivian-white.svg"
          caption="Rivian"
        />
      </div>

      {/* Bottom OURA and MOXION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <HoverImageVideo
          imageSrc={ouraImg}
          videoSrc={work2}
          caption="ŌURA"
          logoSrc="/src/assets/images/oura-logo-white.svg"
        />
        <HoverImageVideo
          imageSrc={moxionImg}
          videoSrc={work3}
          caption="MOXION"
          logoSrc="/src/assets/images/mixion-logo-white.svg"
        />
      </div>
    </section>
  );
};
