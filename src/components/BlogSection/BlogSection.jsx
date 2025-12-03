import React from "react";
import { Link } from "react-router-dom";

export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: "Top 5 Compounds to Invest in New Cairo (2025)",
      category: "Compound",
      image: "https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg",
      excerpt:
        "Discover the fastest-growing compounds in New Cairo offering luxury living and strong investment opportunities.",
      date: "Feb 2025",
      readTime: "4 min read",
    },
    {
      id: 2,
      title: "How to Evaluate a Real Estate Project Before Buying",
      category: "Project",
      image:
        "https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg",
      excerpt:
        "Learn the key indicators of a valuable real estate project and how to choose the right developer.",
      date: "Jan 2025",
      readTime: "5 min read",
    },
    {
      id: 3,
      title: "North Coast Market Update — Where to Buy in 2025?",
      category: "News",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg",
      excerpt:
        "A full analysis of the latest price trends, demand zones, and top beachfront compounds.",
      date: "Dec 2024",
      readTime: "3 min read",
    },
  ];

  return (
    <section className="w-10/12 mx-auto my-20">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold text-[#192665]">
          Latest Blogs & Insights
        </h2>

        <Link to="/blog" className="text-[#C4995A] font-bold hover:underline">
          View All
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <Link key={blog.id} to="/blog" className="group">
            <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
              <div className="relative h-64 overflow-hidden rounded-t-xl">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                <span className="absolute top-3 left-3 bg-[#C4995A] text-white px-3 py-1 text-xs font-bold rounded-full">
                  {blog.category}
                </span>
              </div>

              <div className="p-4 bg-white">
                <p className="text-gray-500 text-sm">
                  {blog.date} • {blog.readTime}
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-gray-800 group-hover:text-[#C4995A] transition">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                  {blog.excerpt}
                </p>

                <button className="mt-4 text-[#192665] font-semibold hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
