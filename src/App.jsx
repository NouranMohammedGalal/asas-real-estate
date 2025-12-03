import { createHashRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import AboutUs from "./components/AboutUs/AboutUs";
import Services from "./components/Services/Services";
import FeaturedProperties from "./components/FeaturedProperties/FeaturedProperties";
import Projects from "./components/Projects/Projects";
import Blog from "./components/Blog/Blog";
import Careers from "./components/Careers/Careers";
import Contact from "./components/Contact/Contact";
import InvestmentOffers from "./components/InvestmentOffers/InvestmentOffers";
import NotFound from "./components/NotFound/NotFound";

function App() {
  let router = createHashRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "aboutUs",
          element: <AboutUs />,
        },
        {
          path: "services",
          element: <Services />,
        },
        {
          path: "featuredProperties",
          element: <FeaturedProperties />,
        },
        {
          path: "projects",
          element: <Projects />,
        },
        {
          path: "investmentOffers",
          element: <InvestmentOffers />,
        },
        {
          path: "blog",
          element: <Blog />,
        },
        {
          path: "careers",
          element: <Careers />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
