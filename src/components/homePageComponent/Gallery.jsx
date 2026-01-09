import React, { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';

import LightGallery from 'lightgallery/react';

// Import LightGallery styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';

// Import plugins
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';

// Import images
import img1 from '../../assets/img_1.jpg';
import img2 from '../../assets/img_2.jpg';
import img3 from '../../assets/img_3.jpg';
import img4 from '../../assets/img_4.jpg';
import img5 from '../../assets/img_17.jpg';
import img6 from '../../assets/img_5.jpg';
import img7 from '../../assets/img_6.jpg';
import img8 from '../../assets/img_7.jpg';
import img9 from '../../assets/img_21.jpg';
import img10 from '../../assets/img_23.jpg';
import img11 from '../../assets/img_26.jpg';
import img12 from '../../assets/img_9.jpg';
import img13 from '../../assets/img_10.jpg';
import img14 from '../../assets/img_11.jpg';
import img15 from '../../assets/img_12.jpg';
import img16 from '../../assets/img_13.jpg';
import img18 from '../../assets/img_14.jpg';
import img17 from '../../assets/img_20.jpg';
import img19 from '../../assets/img_22.jpg';
import img20 from '../../assets/img_15.jpg';
import img21 from '../../assets/img_16.jpg';
import img22 from '../../assets/img_19.jpg';
import img23 from '../../assets/img_24.jpg';
import img24 from '../../assets/img_25.jpg';

export function Gallery() {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22, img23, img24];

  // Group images differently based on screen size
  const mobileGroupedImages = [];
  for (let i = 0; i < images.length; i += 2) {
    mobileGroupedImages.push(images.slice(i, i + 2));
  }

  const desktopGroupedImages = [];
  for (let i = 0; i < images.length; i += 8) {
    desktopGroupedImages.push(images.slice(i, i + 8));
  }

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const groupedImages = isMobile ? mobileGroupedImages : desktopGroupedImages;

  // LightGallery reference
  const lightboxRef = useRef(null);

  return (
    <div className="container mx-auto px-4 md:px-36 bg-back py-8">
      <h1 className="text-center text-3xl sm:text-4xl font-light mb-8 text-gray-800 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-sky-500 after:mx-auto after:mt-3 after:rounded-full">
        GALLERY
      </h1>

      {/* LightGallery Wrapper */}
      <LightGallery
        onInit={(ref) => (lightboxRef.current = ref)}
        speed={500}
        plugins={[lgThumbnail, lgZoom]}
        selector=".lightbox-item"  // Ensures it selects only valid items
        licenseKey="0000-0000-000-0000" // Suppress warning
      >
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          // pagination={{ clickable: true }}
          navigation
          modules={[Pagination, Navigation]}
          className="mySwiper"
          loop={true}
        >
          {groupedImages.map((group, index) => (
            <SwiperSlide key={index}>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4  p-4 rounded-lg shadow-lg">
                {group.map((src, imgIndex) => (
                  <a key={imgIndex} href={src} data-src={src} className="lightbox-item">
                    <div className="aspect-square overflow-hidden rounded-lg">
                      <img
                        src={src}
                        alt={`Gallery ${imgIndex + 1}`}
                        className="w-full h-full object-cover cursor-pointer"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </LightGallery>
    </div >
  );
}
