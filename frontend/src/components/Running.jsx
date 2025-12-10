import "../App.css";
import Navbar from "./Navbar";
import { Route, Routes } from "react-router-dom";
import Photos from "./Photos";
import AboutSection from "./AboutSection";
import WhyChoose from "./WhyChoose";
import GreenTeaSection from "./GreenTeaSection";
import ScrollToTop from "./ScrollToTop";
import Login from "../pages/Login";
import Register from "../pages/Register";

function Running() {
  return (
    <>
      <Navbar />

      <div style={{ marginTop: "80px" }}></div>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                alt="banner"
                style={{ width: "100%", height: "450px", objectFit: "cover" }}
              />

              <Photos heading="Explore new Range" subHeading="Our Category" />
              <AboutSection />

              <Photos heading="GO THROUGH OUR BEST" subHeading="Shop The Best" />

              <img
                src="https://www.thedailymeal.com/img/gallery/the-versatile-grocery-store-aisle-you-should-never-skip/l-intro-1674248899.jpg"
                alt="banner"
                style={{ width: "100%", height: "450px", objectFit: "cover" }}
              />

              <WhyChoose />

              <Photos
                heading="ONLY BUY GOOD"
                subHeading="Our Bestselling Products"
              />

              <GreenTeaSection />
              <ScrollToTop />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default Running;
