import React from 'react';

import { FaWhatsapp } from "react-icons/fa"; // Import WhatsApp Icon
import { useNavigate } from 'react-router-dom';

const Section = ({ title, children }) => (
  <div className="mb-6">
    <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
    <div className="text-gray-600 leading-relaxed">{children}</div>
  </div>
);

const TermsAndConditions = () => {
  const navigate = useNavigate();

  function handleNavigate() {
    window.open('#', '_blank');
  }
  return (
    <>
      <div className="bg-gray-100 min-h-screen pt-24 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-[#FFFEEC] p-8 sm:p-10 rounded-xl shadow-lg">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            A Few Friendly Reminders for a Great Stay
          </h1>
          <p className="text-gray-600 mb-6">
            Guidelines for a seamless experience
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>All-male groups are not allowed.</li>
            <li>This is not a pet-friendly property.</li>
            {/* wheelchair-friendly line removed */}
            <li>
              In case of a power outage, the inverter can support all the
              appliances.
            </li>
            <li>
              Guests can stay connected with complimentary Wi-Fi. Network is
              subject to availability at any given time.
            </li>
            <li>Consumption of non-vegetarian food is allowed.</li>
            <li>Please be mindful and keep noise to a minimum after 10 PM.</li>
            <li>
              There are CCTV cameras that capture the external areas for security
              purposes.
            </li>
            <li>
              The caretaker does not stay on the premises of the same property but
              is available till 10 PM.
            </li>
            <li>This property is a part of a gated community.</li>
            <li>
              Alcohol consumption is allowed. Please do not carry food/drinks in
              and around the pool.
            </li>
            <li>
              Smoking is allowed in the exterior areas of the villa only.
            </li>
            <li>
              We urge you to wear swimming attire in the pool and kindly shower
              before entering.
            </li>
            <li>
              Children should be supervised while they are in or around the pool.
            </li>
            <li>
              Guests are earnestly requested to treat the home with care.
            </li>
          </ul>
          <Section title="Contact Us">
            <p>
              Have questions or need help? <br /> Contact us at{' '}
              <a href="mailto:pipalwa.saurabh@gmail.com" className="text-blue-600 underline">
                pipalwa.saurabh@gmail.com
              </a>{' '}
              <br /> or call <span className="font-medium">+91 9772508844</span>.
            </p>
          </Section>
        </div>
      </div>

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
};

export default TermsAndConditions;
