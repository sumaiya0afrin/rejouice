import { BannerText } from "./BannerText";
import { CursorPlayButton } from "./CursorPlayButton";

export const BannerLayout = () => {
  return (
    <section className="h-[180vh] text-white relative">
      <BannerText />
      <CursorPlayButton />
    </section>
  );
};
