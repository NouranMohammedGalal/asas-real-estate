import React from "react";
import { Link, NavLink } from "react-router-dom";
import logoImage from "../../assets/asas-logo.svg";

export default function Navbar() {
  return (
    <nav className="bg-[#c4995a12] w-full z-20 top-0 start-0 shadow">
      <div className="flex flex-wrap items-center justify-between  w-full p-4">
        <Link to="" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src={logoImage} className="h-45 w-auto" alt="ASAS Logo" />
          <span className="self-center text-6xl font-extrabold font-serif tracking-widest whitespace-nowrap text-[#192B65] hidden md:inline">
            AS
            <span className="text-[#C4995A]">A</span>S
          </span>
        </Link>

        <button
          data-collapse-toggle="navbar-multi-level-dropdown"
          type="button"
          className="inline-flex items-center justify-center p-2 w-12 h-12 text-[#192B65] rounded shadow-md bg-[#C8A772]  focus:outline-none focus:ring-2 focus:ring-[#C4995A] transition-all duration-300 md:hidden"
          aria-controls="navbar-multi-level-dropdown"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>
        <div
          className="hidden w-full md:block md:w-auto"
          id="navbar-multi-level-dropdown"
        >
          <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 text-[#C4995A] font-bold text-lg rounded md:bg-transparent md:p-0"
                    : "block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                }
                aria-current="page"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/aboutUs"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                About
              </NavLink>
            </li>
            <li>
              <button
                id="multiLevelDropdownButton"
                data-dropdown-toggle="multi-dropdown"
                className="flex items-center justify-between w-full py-2 px-3 rounded text-[#192b65d6] font-bold text-lg text-heading md:w-auto  md:border-0 md:hover:text-fg-brand md:p-0"
              >
                Services
                <svg
                  className="w-4 h-4 ms-1.5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                id="multi-dropdown"
                className="z-10 hidden bg-[#C8A772] border-solid rounded shadow-sm w-fit"
              >
                <ul
                  className="p-2 text-base text-[#192b65d6] font-bold"
                  aria-labelledby="multiLevelDropdownButton"
                >
                  <li>
                    <NavLink
                      to="#"
                      className="inline-flex items-center w-full p-2 rounded"
                    >
                      Brokerage Buying & Selling
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="#"
                      className="inline-flex items-center w-full p-2 rounded"
                    >
                      Property Management
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="#"
                      className="inline-flex items-center w-full p-2 rounded"
                    >
                      Real Estate Consulting
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="#"
                      className="inline-flex items-center w-full p-2 rounded"
                    >
                      Real Estate Marketing
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="#"
                      className="inline-flex items-center w-full p-2 rounded"
                    >
                      After-Sales Services
                    </NavLink>
                  </li>
                </ul>
              </div>
            </li>

            <li>
              <NavLink
                to="/featuredProperties"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                Properties
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/projects"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                Projects
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/investmentOffers"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                Investment Offers
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/blog"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                Blog
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/careers"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                Careers
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className="block py-2 px-3 text-[#192b65d6] font-bold text-lg rounded md:bg-transparent md:p-0"
                aria-current="page"
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="#"
                className="text-[#192b65d6] font-bold rounded px-3 py-2 md:mr-4"
              >
                العربية
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
