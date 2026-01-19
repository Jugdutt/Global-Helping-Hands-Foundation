import { Routes, Route } from "react-router-dom";
import AboutUs from "./Components/AboutUsSection/AboutUs.jsx";
import GetInTouch from "./Components/GetInTouchSection/GetInTouch.jsx";
import DonateUs from "./Components/DonateUsSection/DonateUs.jsx";
import Hero from "./Components/HeroSection/Hero.jsx";
import WelfareSection from "./Components/WelfareSection/WelfareSection.jsx";
import GalleryImages from "./Components/GallerySection/GalleryImages.jsx";
import Footer from "./Components/FooterSection/Footer.jsx";
import Header from "./Components/HeaderSection/Header.jsx";
import NavbarMain from "./Components/NavbarSection/NavBarMain.jsx";

const App = () => {
  return (
    <>
      <Header />
      <NavbarMain />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <AboutUs />
              <WelfareSection />
              <GalleryImages />
            </>
          }
        />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/welfareprojects" element={<WelfareSection />} />
        <Route path="/gallery" element={<GalleryImages />} />
        <Route path="/donate-us" element={<DonateUs />} />
        <Route path="/getintouch" element={<GetInTouch />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
