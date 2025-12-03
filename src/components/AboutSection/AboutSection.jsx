import React from "react";

export default function AboutSection() {
  return (
    <section className="w-10/12 mx-auto mt-16">
      <h2 className="text-3xl font-extrabold text-[#192B65] mb-6">About Us</h2>
      <p className="text-gray-700 text-lg mb-6">
        ASAS Real Estate has been a cornerstone in the Egyptian property market
        for over a decade, helping thousands of clients find their dream homes,
        lucrative investment opportunities, and reliable property management
        solutions. Our mission is to provide a seamless, transparent, and
        personalized real estate experience for every client, whether you are
        buying, selling, or investing. Our team of seasoned experts brings
        extensive knowledge of local and national markets, ensuring that each
        transaction is handled with the utmost professionalism and integrity.
        <br />
        <br />
        We believe that real estate is not just about properties—it’s about
        people. That’s why we prioritize building lasting relationships with our
        clients, understanding their unique needs, and guiding them through
        every step of the process. From comprehensive market analysis to
        innovative marketing strategies and hands-on property management, ASAS
        Real Estate offers a full spectrum of services designed to make property
        ownership and investment simple, secure, and rewarding.
        <br />
      </p>
      <div>
        <ul className="space-y-4">
          {[
            "Trust & Transparency in every deal",
            "Expertise in the Egyptian real estate market",
            "Customer-focused approach",
            "Innovative solutions for seamless property transactions",
          ].map((item, index) => (
            <li key={index} className="flex items-center font-bold">
              <span className="text-[#C4995A] mr-3">✔</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
