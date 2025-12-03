import React from "react";
import { Link } from "react-router-dom";
import newCairoCompoundImage from "../../assets/new-cairo-compound.webp";
import sheikhZayedVillasImage from "../../assets/sheikh-zayed-villas.webp";
import northCoastResortImage from "../../assets/north-coast-resort.webp";

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      name: "New Cairo Residential Compound",
      image: newCairoCompoundImage,
      location: "New Cairo",
      startingFrom: "2,500,000 EGP",
      phone: "01000000000",
    },
    {
      id: 2,
      name: "Sheikh Zayed Luxury Villas",
      image: sheikhZayedVillasImage,
      location: "Sheikh Zayed",
      startingFrom: "5,200,000 EGP",
      phone: "01000000000",
    },
    {
      id: 3,
      name: "North Coast Beach Resort",
      image: northCoastResortImage,
      location: "North Coast",
      startingFrom: "3,000,000 EGP",
      phone: "01000000000",
    },
  ];

  return (
    <section className="w-10/12 mx-auto my-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-extrabold text-[#192665]">Projects</h2>

        <Link
          to="/projects"
          className="text-[#C4995A] font-bold hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-xl overflow-hidden shadow-md bg-white group hover:shadow-xl transition"
          >
            <Link to="/projects">
              <img
                src={project.image}
                alt={project.name}
                className="h-64 w-full object-cover group-hover:scale-105 transition"
              />
            </Link>

            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-800">
                {project.name}
              </h3>
              <p className="text-gray-600 text-sm mb-1">{project.location}</p>

              <p className="text-gray-950  text-base font-semibold mb-3">
                Starting From: {project.startingFrom}
              </p>

              <div className="flex gap-3">
                <a
                  href={`https://wa.me/${project.phone}`}
                  target="_blank"
                  className="flex items-center justify-center w-1/2  text-green-600 py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  <i className="fa-brands fa-whatsapp"></i> WhatsApp
                </a>

                <a
                  href={`tel:${project.phone}`}
                  className="flex items-center justify-center w-1/2 text-[#192665] py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  <i className="fa-solid fa-phone"></i>
                  Call
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
