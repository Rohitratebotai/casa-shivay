import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaWhatsapp } from "react-icons/fa"; // Import WhatsApp Icon

const CancellationRefundPolicy = () => {
  const navigate = useNavigate();

  function handleNavigate() {
    window.open('#', '_blank');
  }
  return (
    <>
      <div className="bg-gray-100 min-h-screen py-20 px-4">
        <div className="max-w-3xl mx-auto bg-[#FFFEEC] p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">
            Cancellation and Refund Policy
          </h1>

          <p className="text-gray-700 mb-4 leading-relaxed">
            At Casa Shivay, we aim to provide our guests with a seamless and transparent booking experience.
            This Cancellation and Refund Policy outlines the terms related to cancellations, refunds, and changes to bookings.
            By confirming a reservation with us, you acknowledge and agree to the following terms.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">Cancellation Policy</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Guests may cancel their booking by informing us in advance. If the cancellation is made more than 48 hours
            prior to the check-in date, a full refund will be issued. For cancellations made within 48 hours of the check-in date,
            a charge equivalent to one night’s stay will be applicable.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">Refund Policy</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            All eligible refunds will be processed within 7–10 business days from the date of cancellation confirmation.
            Refunds will be credited via the original mode of payment. Please note that any service or transaction fees
            charged by the booking platform or payment gateway are non-refundable.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">Non-Refundable Bookings</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Certain reservations may be marked as non-refundable at the time of booking.
            In such cases, no refund will be provided, irrespective of the timing of the cancellation.
            Kindly review the terms and conditions before confirming your reservation.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">Reservation Modifications</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            If you wish to make any changes to your reservation (such as modifying the check-in date, number of guests, etc.),
            please get in touch with us directly. All changes are subject to availability and may involve additional charges.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">Contact Us</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            For any queries or further clarification regarding our cancellation and refund policy, feel free to reach out to us at{' '}
            <a
              href="mailto:pipalwa.saurabh@gmail.com"
              className="text-blue-600 underline"
            >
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

export default CancellationRefundPolicy;
