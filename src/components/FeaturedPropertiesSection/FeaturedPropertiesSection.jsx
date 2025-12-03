import React from "react";
import { Link } from "react-router-dom";

export default function FeaturedPropertiesSection() {
  const properties = [
    {
      id: 1,
      name: "apartment in New Cairo",
      location: "New Cairo, Fifth Settlement",
      price: "3,500,000 EGP",
      image:
        "https://images.pexels.com/photos/1693946/pexels-photo-1693946.jpeg",
    },
    {
      id: 2,
      name: "Modern Villa in Sheikh Zayed",
      location: "Sheikh Zayed City",
      price: "7,800,000 EGP",
      image:
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    },
    {
      id: 3,
      name: "Cozy Apartment in Maadi",
      location: "Maadi, Degla",
      price: "2,100,000 EGP",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
    },
    {
      id: 4,
      name: "Sea View Chalet in North Coast",
      location: "North Coast",
      price: "4,900,000 EGP",
      image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    },
  ];
  return (
    <div className="w-10/12 mx-auto mt-16">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-extrabold text-[#192665]">
          Featured Properties
        </h2>

        <Link
          to="/properties"
          className="text-[#C4995A] font-bold hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="flex flex-wrap  -m-2">
        {properties.map((property) => (
          <div
            key={property.id}
            className="lg:basis-1/4 md:basis-1/3 sm:basis-1/2 p-2 w-full mb-3"
          >
            <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm min-h-102">
              <Link to="#">
                <img
                  className="rounded-lg w-full h-52 object-cover"
                  src={property.image}
                  alt="Property Image"
                />
                <h5 className="mt-6 mb-1 text-2xl font-semibold tracking-tight text-gray-900">
                  {property.name}
                </h5>
                <p className="text-gray-600 text-sm mb-2">
                  <i className="fa-solid fa-location-dot"></i>{" "}
                  {property.location}
                </p>
                <p className="text-lg font-bold text-[#C4995A]">
                  {property.price}
                </p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
