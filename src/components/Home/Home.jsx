import React from "react";
import { Link } from "react-router-dom";
import HeroSlider from "../HeroSlider/HeroSlider";
import ServiceSection from "../ServiceSection/ServiceSection";
import AboutSection from "../AboutSection/AboutSection";
import FeaturedPropertiesSection from "../FeaturedPropertiesSection/FeaturedPropertiesSection";
import ProjectSection from "../ProjectSection/ProjectSection";
import BlogSection from "../BlogSection/BlogSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSlider />
      <AboutSection />

      <FeaturedPropertiesSection />
      <ServiceSection />
      <ProjectSection />
      <BlogSection />
    </div>
  );
}
