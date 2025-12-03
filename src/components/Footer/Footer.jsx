import { Link } from "react-router-dom";
import appStoreLogo from "/images/app-store-logo.svg";
import googlePlayLogo from "/images/google-play-logo.svg";

export default function Footer() {
  return (
    <footer className="bg-[#c4995a12] py-10 mx-auto">
      <div className="mx-auto w-10/12 ">
        <Link
          to=""
          className="flex items-center justify-center md:justify-start  rtl:space-x-reverse"
        >
          <span className="self-center text-6xl font-extrabold font-serif tracking-widest whitespace-nowrap text-[#192B65]">
            AS
            <span className="text-[#C4995A]">A</span>S
          </span>
        </Link>

        <div className="flex  flex-col md:flex-row justify-between items-center mt-8">
          <div>
            <label className="block text-base text-gray-500">
              Real Estate Company
            </label>
            <a className="fa-brands fa-instagram text-[#192B65] text-3xl"></a>
            <a className="fa-brands fa-facebook text-[#192B65] text-3xl"></a>
            <a className="fa-brands fa-twitter text-[#192B65] text-3xl"></a>
            <a className="fa-brands fa-youtube text-[#192B65] text-3xl"></a>
          </div>
          <div>
            <h6 className="text-sm text-gray-500">Download Our Application</h6>
            <div className="flex justify-center items-center space-x-4 h-10">
              <img
                src={appStoreLogo}
                alt="App Store"
                className="w-24 object-contain"
              />
              <img
                src={googlePlayLogo}
                alt="Google Play"
                className="w-24 object-contain"
              />
            </div>
          </div>
        </div>

        <div className="w-full border-t border-gray-300 h-0.5 "></div>
        <div className="flex justify-between items-center mt-2 flex-col md:flex-row">
          <span className="text-sm  sm:text-center font-bold text-gray-950 p-0.5">
            © Copyright 2025 - ASAS.
          </span>
          <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
            <li>
              <a
                href="#"
                className="font-bold text-lg text-gray-500 me-4 md:me-6 "
              >
                Terms & Conditions
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-bold text-lg text-gray-500 me-4 md:me-6"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-bold text-lg text-gray-500 me-4 md:me-6"
              >
                Cookies Policy
              </a>
            </li>
            <li>
              <a href="#" className="font-bold text-lg text-gray-500">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
