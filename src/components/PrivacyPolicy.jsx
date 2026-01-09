import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // or use <a> if not using react-router
import Header from './Header';
import Footer from './Footer';

import { FaWhatsapp } from "react-icons/fa"; // Import WhatsApp Icon

const PrivacyPolicy = () => {

  const navigate = useNavigate();

  function handleNavigate() {
    window.open('#', '_blank');
  }
  return (
    <>
      <div className="bg-gray-100 h-fit px-4 py-14">
        <div className="max-w-3xl mx-auto bg-[#FFFEEC] p-6 md:p-10 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Privacy Policy</h1>

          <p className="text-gray-600 mb-4">
            At <strong>Casa Shivay</strong>, we value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, disclose, and safeguard your data when you interact with our website or make use of our services. By using our website or booking a stay with us, you agree to the practices described below.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Information We Collect</h2>
          <p className="text-gray-600 mb-4">
            When you make a reservation or contact us through our website, we may collect personal details including your name, email address, phone number, postal address, identification documents, payment information, and preferences related to your stay.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">
            The information we collect is used to confirm your reservations, enhance your guest experience, respond to inquiries, process payments, and send important updates. Occasionally, we may send you promotional offers or information relevant to your interests, but you can opt out at any time.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Sharing of Data</h2>
          <p className="text-gray-600 mb-4">
            We do not sell or rent your personal data. Your information may be shared only with trusted third-party vendors or service providers (e.g., payment gateways, IT support) who help us operate efficiently. These partners are required to maintain strict confidentiality. We may also disclose information when required by law or government authorities.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Data Security</h2>
          <p className="text-gray-600 mb-4">
            We implement robust security measures such as encryption, secure servers, and firewalls to protect your personal data from unauthorized access or misuse. While we strive to use commercially acceptable means to protect your data, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Your Privacy Rights</h2>
          <p className="text-gray-600 mb-4">
            You have the right to access, modify, or delete your personal information held by us. You may also object to our processing or request data portability. To exercise any of these rights, please contact us through the details provided below.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Policy Updates</h2>
          <p className="text-gray-600 mb-4">
            We may revise this Privacy Policy occasionally to reflect changes in our practices or legal requirements. The latest version will always be available on our website. Continued use of our services after such updates constitutes your acceptance of the revised policy.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Contact Us</h2>
          <p className="text-gray-600">
            If you have any questions about this Privacy Policy or your personal data, please reach out to us at{' '}
            <a href="mailto:pipalwa.saurabh@gmail.com" className="text-blue-600 hover:underline">
              pipalwa.saurabh@gmail.com
            </a>{' '}
            or call us at <span className="font-medium">+91 9772508844</span>.
          </p>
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

export default PrivacyPolicy;
