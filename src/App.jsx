import ReactLenis, { useLenis } from "lenis/react";
import { BannerLayout } from "./components/banner/BannerLayout";
import { Header } from "./components/shared/Header";
import { TagLine } from "./components/TagLine";
import { Works } from "./components/works/Works";


function App() {
  const lenis = useLenis((lenis) => {
    // console.log(lenis);
  });

  return (
    <>
      <ReactLenis root />

      <Header />
      <BannerLayout />
      <TagLine />
      <Works/>
    </>
  );
}

export default App;
