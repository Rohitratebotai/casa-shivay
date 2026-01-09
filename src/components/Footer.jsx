import { FaShieldAlt, FaFileContract, FaUndoAlt, FaFacebook, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="w-full bg-[var(--color-nav-fixed)] text-white py-6 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm">
        {/* Left Section */}
        <div className="flex flex-col md:items-start text-lg">
          <p className="opacity-90 mb-1">
            © <span className="font-medium">Casa Shivay</span>. All Rights Reserved.
          </p>
          <p className="opacity-90">
            Powered by:{" "}
            <a
              href="https://ratebotai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b-2 border-transparent hover:border-btn-secondary hover:text-btn-secondary transition duration-300 px-1"
            >
              Ratebot Ai
            </a>
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-white text-lg">
          <button
            onClick={() => navigate("privacy-policy")}
            className="flex items-center gap-2  transition duration-200"
          >
            <FaShieldAlt className="text-base" />
            <span className="font-medium">Privacy Policy</span>
          </button>
          <button
            onClick={() => navigate("terms-and-conditions")}
            className="flex items-center gap-2  transition duration-200"
          >
            <FaFileContract className="text-base" />
            <span className="font-medium">Terms & Conditions</span>
          </button>
          <button
            onClick={() => navigate("cancellation-and-refund-policy")}
            className="flex items-center gap-2  transition duration-200"
          >
            <FaUndoAlt className="text-base" />
            <span className="font-medium">Refund Policy</span>
          </button>

          {/* Facebook Link */}
          <a
            href="https://www.facebook.com/" // Replace with your Facebook page/profile
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 w-9 rounded-full bg-blue-700 transition duration-200"
          >
            <FaFacebook className="text-4xl" />
          </a>

          {/* Instagram Link */}
          <a
            href="https://www.instagram.com/" // Replace with your Instagram page/profile
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 w-9 rounded-xl bg-pink-700 transition duration-200"
          >
            <FaInstagram className="text-4xl" />
          </a>


        </div>
      </div>
    </footer>
  );
}

export default Footer;
