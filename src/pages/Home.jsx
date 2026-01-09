import { ParallaxEffect } from "../components/homePageComponent/ParallaxEffect";
import { useNavigate } from "react-router-dom";
// import img from "../assets/homePageImages/home-page.jpg";
import img_2 from "../assets/img_3.jpg"; // Corrected the file path
import img_3 from "../assets/img_16.jpg";
import logo from '../assets/logo.png'; // Corrected the file path

// import { AboutUs } from "../components/homePageComponent/AboutUs";
import { Accommodation } from "../components/homePageComponent/Accommodation";
import { Gallery } from "../components/homePageComponent/Gallery";
import { Testimonial } from "../components/homePageComponent/Testimonial";
import { ContactUs } from "../components/homePageComponent/ContactUs";
import { FaWhatsapp, FaInstagram } from "react-icons/fa"; // Import WhatsApp Icon
import { Facilities } from "../components/homePageComponent/Facilities"; // Import Facilities component
import ImageGrid from "../components/homePageComponent/ImageGrid";
import TestimonialSlider from "../components/homePageComponent/TestimonialSlider";

// import bannerVideo from '../assets/banner.mp4'
import bannerImage from '../assets/img_20.jpg'

export function Home() {
  const navigate = useNavigate();

  function handleNavigate() {
    window.open('#', '_blank');
  }

  return (
    <>
      {/* for video banner  */}
      {/* <div className="relative w-full h-96 md:h-screen overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={bannerVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div> */}
      {/* for image banner */}
      <div className="relative w-full h-96 md:h-screen overflow-hidden">
        <img
          src={bannerImage}
          alt="Banner"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col min-h-screen px-4 md:px-20 lg:px-40 ">
        {/* Animated Resort Name */}
        <div className="flex h-60 justify-center items-center">
          {/* <h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center 
               bg-gradient-to-r from-[#42c0b6] via-[#3baea0] to-[#2e9c94]
               text-transparent bg-clip-text animate-fade-in drop-shadow-xl"
            style={{ fontFamily: "'Ancizar Serif', serif" }}
          >
            Kabana De Nature
          </h1> */}
          <img className=" h-40 " src={logo} alt="" />

        </div>

        {/* Parallax Effect */}
        <ParallaxEffect
          img={img_2}
          height="h-[60vh] md:h-[50vh]"
          className="object-cover object-bottom bg-fixed"
        />
      </div>

      {/* Sections with Responsive Spacing */}
      <div className="mt-10 md:mt-20" id="">
        <ImageGrid />
      </div>

      <div className="mt-10 md:mt-20" id="accommodation">
        <Accommodation />
      </div>

      <div className="mt-10 md:mt-20" id="facilities">
        <Facilities />
      </div>

      <div id="gallery" className="mt-10 md:mt-20">
        <Gallery />
      </div>

      <div className="mb-20 px-0 py-10">
        <ParallaxEffect img={img_3} height="min-h-[70vh] md:min-h-[70vh]">
          <Testimonial />
        </ParallaxEffect>
      </div>

      <div className="mb-20 px-4 py-10">
        <TestimonialSlider />
      </div>

      <div id="contact" className="mt-10 md:mt-20">
        <ContactUs />
      </div>

      {/* Floating Buttons */}
      <div className="fixed bottom-40 right-0 flex gap-4 px-6 md:px-12 z-50">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/9772508844"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-500 text-[#FFFEEC] px-2 py-2 rounded-full shadow-lg hover:bg-green-600 transition-all"
        >
          <FaWhatsapp size={40} className="text-[#FFFEEC]" />
        </a>

        {/* Instagram Button */}
        {/* <a
          href="https://www.instagram.com/ferns.citadel?igsh=MTAxaXB4dnlnbGR0aQ%3D%3D&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-pink-500 text-[#FFFEEC] px-4 py-4 rounded-full shadow-lg hover:bg-pink-600 transition-all"
        >
          <FaInstagram size={24} className="text-[#FFFEEC]" />
        </a> */}

        {/* Floating Book Now Button */}
        <button
          className="fixed text-2xl !border !border-[var(--color-nav-fixed)] bottom-[6.5vh] md:bottom-10 right-4 md:right-10 -translate-y-1/2 text-[var(--color-nav-fixed)] bg-white px-4  !tracking-normal py-2 md:px-4 md:py-2 rounded-full shadow-lg hover:bg-[var(--color-nav-fixed)] hover:text-white transition-all font-medium z-50"
          onClick={handleNavigate}
        >
          Book Now
        </button>
      </div>
    </>
  );
}
