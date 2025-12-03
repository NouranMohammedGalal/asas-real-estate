import React from "react";
import { Link } from "react-router-dom";

export default function ServiceSection() {
  const services = [
    {
      title: "Property Buying & Selling",
      description:
        "Helping clients buy or sell residential and commercial properties with expert guidance and maximum value.",
      icon: "fa-solid fa-handshake",
      link: "/services/buy-sell",
    },
    {
      title: "Property Management",
      description:
        "Full management solutions including maintenance, rent collection, and tenant handling.",
      icon: "fa-solid fa-building-shield",
      link: "/services/management",
    },
    {
      title: "Real Estate Consultancy",
      description:
        "Professional advice and market insights to help you make smart real estate decisions.",
      icon: "fa-solid fa-chart-line",
      link: "/services/consultancy",
    },
    {
      title: "Property Marketing",
      description:
        "High-quality marketing using professional photography, optimized listings, and targeted ads.",
      icon: "fa-solid fa-bullhorn",
      link: "/services/marketing",
    },
    {
      title: "Rental Services",
      description:
        "Helping clients find the right rental units and supporting landlords with reliable tenant sourcing.",
      icon: "fa-solid fa-key",
      link: "/services/rent",
    },
    {
      title: "After-Sales Services",
      description:
        "Dedicated post-purchase assistance including documentation, handover, and property registration.",
      icon: "fa-solid fa-headset",
      link: "/services/after-sales",
    },
  ];

  return (
    <div className="w-10/12 mx-auto mt-16">
      <h2 className="text-3xl font-extrabold text-[#192B65] mb-6">
        Our Services
      </h2>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
        {services.map((service, index) => (
          <Link
            to={service.link}
            key={index}
            className="
              group block bg-white border border-gray-200 rounded-xl p-6 shadow-sm
              hover:shadow-xl hover:border-[#C4995A] hover:-translate-y-2 hover:bg-[#C4995A]/10
              transition-all duration-300 ease-out
            "
          >
            <div className="text-[#C4995A] text-4xl mb-4 group-hover:text-[#192B65] transition-all">
              <i className={service.icon}></i>
            </div>

            <h3 className="text-xl font-bold text-[#192B65] mb-2 group-hover:text-[#C4995A] transition-all">
              {service.title}
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed group-hover:text-[#192B65] transition-all">
              {service.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
